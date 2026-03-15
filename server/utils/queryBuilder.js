/**
 * Builds a dynamic UPDATE query from an object of field values.
 * Only includes fields that are present and not undefined.
 *
 * @param {string} table - Table name
 * @param {Object} fields - Object mapping column names to values
 * @param {string} whereColumn - Column for WHERE clause
 * @param {*} whereValue - Value for WHERE clause
 * @returns {{ text: string, values: any[] } | null}
 */
function buildUpdateQuery(table, fields, whereColumn, whereValue) {
  const updates = [];
  const values = [];
  let idx = 1;

  for (const [column, value] of Object.entries(fields)) {
    if (value !== undefined) {
      updates.push(`${column} = $${idx++}`);
      values.push(value);
    }
  }

  if (updates.length === 0) {
    return null;
  }

  values.push(whereValue);
  const text = `UPDATE ${table} SET ${updates.join(', ')} WHERE ${whereColumn} = $${idx} RETURNING *`;
  return { text, values };
}

module.exports = { buildUpdateQuery };
