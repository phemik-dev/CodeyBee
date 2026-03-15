-- CodeyBee Platform Database Schema
-- Enterprise-grade schema with proper constraints, indexes, and audit trails

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enum types
CREATE TYPE user_role AS ENUM ('admin', 'lead', 'developer', 'reviewer', 'viewer');
CREATE TYPE division_type AS ENUM ('frontend', 'backend', 'deployment', 'fullstack', 'qa');
CREATE TYPE project_status AS ENUM ('draft', 'planning', 'active', 'review', 'completed', 'archived');
CREATE TYPE srs_status AS ENUM ('draft', 'in_review', 'approved', 'revision_needed', 'final');
CREATE TYPE task_status AS ENUM ('backlog', 'todo', 'in_progress', 'in_review', 'done', 'blocked');
CREATE TYPE assessment_type AS ENUM ('code_quality', 'security', 'performance', 'architecture', 'compliance', 'readiness', 'automated', 'ai_readiness', 'ai_evaluation');
CREATE TYPE knowledge_category AS ENUM ('skill', 'rule', 'guideline', 'template', 'reference', 'coaching');
CREATE TYPE coaching_status AS ENUM ('scheduled', 'in_progress', 'completed', 'action_required');

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role user_role NOT NULL DEFAULT 'developer',
    division division_type NOT NULL DEFAULT 'fullstack',
    avatar_url VARCHAR(500),
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMPTZ,
    onboarding_completed BOOLEAN DEFAULT false,
    github_id TEXT UNIQUE,
    github_login TEXT,
    github_avatar TEXT,
    github_token TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects table
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    client_name VARCHAR(255),
    status project_status DEFAULT 'draft',
    repository_url VARCHAR(500),
    tech_stack JSONB DEFAULT '[]',
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Project members (many-to-many)
CREATE TABLE project_members (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    role VARCHAR(50) DEFAULT 'member',
    joined_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(project_id, user_id)
);

-- SRS Documents
CREATE TABLE srs_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    version VARCHAR(20) DEFAULT '1.0.0',
    status srs_status DEFAULT 'draft',

    -- SRS Sections (IEEE 830 / ISO/IEC/IEEE 29148 compliant)
    introduction TEXT,
    purpose TEXT,
    scope TEXT,
    definitions TEXT,
    overall_description TEXT,
    product_perspective TEXT,
    product_features TEXT,
    user_characteristics TEXT,
    constraints TEXT,
    assumptions_dependencies TEXT,
    functional_requirements JSONB DEFAULT '[]',
    non_functional_requirements JSONB DEFAULT '[]',
    external_interfaces TEXT,
    system_requirements TEXT,
    acceptance_criteria JSONB DEFAULT '[]',

    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    approved_by UUID REFERENCES users(id) ON DELETE SET NULL,
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- SRS Revision History
CREATE TABLE srs_revisions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    srs_id UUID REFERENCES srs_documents(id) ON DELETE CASCADE,
    version VARCHAR(20) NOT NULL,
    changes TEXT NOT NULL,
    changed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    snapshot JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Assessment Filter
CREATE TABLE assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    type assessment_type NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,

    -- Scoring
    criteria JSONB DEFAULT '[]',
    overall_score DECIMAL(5,2),
    max_score DECIMAL(5,2) DEFAULT 100,
    pass_threshold DECIMAL(5,2) DEFAULT 70,
    passed BOOLEAN,

    -- Findings
    findings JSONB DEFAULT '[]',
    recommendations JSONB DEFAULT '[]',
    blockers JSONB DEFAULT '[]',

    assessed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    reviewed_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Knowledge Base (Skills, Rules, .md files)
CREATE TABLE knowledge_files (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    filename VARCHAR(255) NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    content TEXT,
    category knowledge_category DEFAULT 'reference',
    tags JSONB DEFAULT '[]',
    file_size INTEGER,
    mime_type VARCHAR(100),
    uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tasks (async cross-division workflow)
CREATE TABLE tasks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    division division_type NOT NULL,
    status task_status DEFAULT 'backlog',
    priority INTEGER DEFAULT 3 CHECK (priority BETWEEN 1 AND 5),
    assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
    created_by UUID REFERENCES users(id) ON DELETE SET NULL,
    parent_task_id UUID REFERENCES tasks(id) ON DELETE SET NULL,
    depends_on UUID[] DEFAULT '{}',
    due_date TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Task Comments (async communication)
CREATE TABLE task_comments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    content TEXT NOT NULL,
    attachments JSONB DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Coaching Sessions
CREATE TABLE coaching_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    coach_id UUID REFERENCES users(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    topic TEXT,
    status coaching_status DEFAULT 'scheduled',
    notes TEXT,
    action_items JSONB DEFAULT '[]',
    division division_type,
    session_date TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activity Log (audit trail)
CREATE TABLE activity_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    details JSONB DEFAULT '{}',
    ip_address INET,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Git Repository tracking
CREATE TABLE git_repositories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    path VARCHAR(500),
    status VARCHAR(50) DEFAULT 'initializing',
    structure JSONB DEFAULT '{}',
    generated_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Settings (key-value store for configuration)
CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Codey Conversations
CREATE TABLE codey_conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
    title TEXT DEFAULT 'New conversation',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Codey Messages
CREATE TABLE codey_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID REFERENCES codey_conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Deployments
CREATE TABLE deployments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    status TEXT DEFAULT 'pending',
    deploy_path TEXT,
    deploy_url TEXT,
    log TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_created_by ON projects(created_by);
CREATE INDEX idx_srs_project ON srs_documents(project_id);
CREATE INDEX idx_srs_status ON srs_documents(status);
CREATE INDEX idx_assessments_project ON assessments(project_id);
CREATE INDEX idx_assessments_type ON assessments(type);
CREATE INDEX idx_knowledge_project ON knowledge_files(project_id);
CREATE INDEX idx_knowledge_category ON knowledge_files(category);
CREATE INDEX idx_tasks_project ON tasks(project_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_division ON tasks(division);
CREATE INDEX idx_tasks_assigned ON tasks(assigned_to);
CREATE INDEX idx_activity_project ON activity_log(project_id);
CREATE INDEX idx_activity_user ON activity_log(user_id);
CREATE INDEX idx_activity_created ON activity_log(created_at);
CREATE INDEX idx_coaching_project ON coaching_sessions(project_id);
CREATE INDEX idx_coaching_user ON coaching_sessions(user_id);
CREATE INDEX idx_codey_conv_user ON codey_conversations(user_id);
CREATE INDEX idx_codey_conv_updated ON codey_conversations(updated_at);
CREATE INDEX idx_codey_msg_conv ON codey_messages(conversation_id);
CREATE INDEX idx_codey_msg_created ON codey_messages(created_at);
CREATE INDEX idx_deployments_project ON deployments(project_id);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers
CREATE TRIGGER trg_users_updated BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_projects_updated BEFORE UPDATE ON projects FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_srs_updated BEFORE UPDATE ON srs_documents FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_assessments_updated BEFORE UPDATE ON assessments FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_knowledge_updated BEFORE UPDATE ON knowledge_files FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_tasks_updated BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_coaching_updated BEFORE UPDATE ON coaching_sessions FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_codey_conv_updated BEFORE UPDATE ON codey_conversations FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Seed default admin user (password: CodeyBee@2024!)
INSERT INTO users (email, password_hash, first_name, last_name, role, division)
VALUES ('admin@aibizhive.com', '$2a$12$LJ3a4OU5L6JVqBMNZqxVYeK7.Q5HdQ5G5kN5J5z5zD5placeholder', 'Admin', 'AIBizHive', 'admin', 'fullstack');
