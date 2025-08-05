function SelectStatus({ onSelectStatus, statusData, saving }) {
  return (
    <select
      className={`appointment__status appointment__status--${statusData}`}
      onChange={onSelectStatus}
      name="status"
      value={statusData}
      disabled={saving}
    >
      <option value="active">active</option>
      <option value="completed">completed</option>
      <option value="scheduled">scheduled</option>
    </select>
  );
}

export default SelectStatus;