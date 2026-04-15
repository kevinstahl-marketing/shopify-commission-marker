export default function AppIndex() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Commission Settings</h1>

      <div style={{ marginTop: "20px" }}>
        <label>Rep Code</label>
        <br />
        <input type="text" placeholder="e.g. john123" />
      </div>

      <div style={{ marginTop: "20px" }}>
        <button type="button">Save</button>
      </div>
    </div>
  );
}