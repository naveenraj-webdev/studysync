import "./Task.css";

function Task(){
    return(
        <div className="task-page">
            <h1>Tasks</h1>
            <p>Manage your daily tasks efficiently.</p>
            <button className="add-btn">
                + Add New Task
            </button>

            <div className="empty-state">
                <h3>No tasks yet.</h3>
                <p>Start by adding your first task!</p>
            </div>
        </div>
    );
}

export default Task;