function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return;
    const li = document.createElement('li');
    li.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee;';
    li.innerHTML = `
                <span style="flex:1;color:#555;">${text}</span>
                <button onclick="this.parentElement.remove()" style="padding:4px 8px;background:#dc3545;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:12px;">Delete</button>
            `;
    document.getElementById('taskList').appendChild(li);
    input.value = '';
}