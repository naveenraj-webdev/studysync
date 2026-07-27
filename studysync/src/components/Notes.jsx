import { useState ,useEffect} from "react";
import "./Notes.css";
import { VscNoNewline } from "react-icons/vsc";

function Notes(){
    const[title, setTitle] = useState("");
    const[content, setContent] = useState("");
    const[notes, setNotes] = useState(()=>{
        const savedNotes = localStorage.getItem("notes");
        return savedNotes ? JSON.parse(savedNotes) : [];
    });
    const[editingIndex, setEditingIndex] = useState(null);

    useEffect(()=>{
        localStorage.setItem("notes",JSON.stringify(notes))
    },[notes])

    const addNote = () =>{
        if(title.trim() === "" || content.trim() === "") return;

        if (editingIndex !== null){
            const updatedNotes = notes.map((note, index)=> index === editingIndex ?
            {title: title, content:content} : note 
        );
        setNotes(updatedNotes);
        setEditingIndex(null);

        }else{
        const newNote = {
            title: title,
            content: content
        };
        setNotes([...notes, newNote]);

        setTitle("");
        setContent("");
    }
}

    const deleteNote = (indexToDelete) =>{
        const updatedNotes = notes.filter((note, index)=> index !== indexToDelete);
        setNotes(updatedNotes)
    }

    const editNote = (index) =>{
        setTitle(notes[index].title);
        setContent(notes[index].content);
        setEditingIndex(index);
    }
    return(
        <div className="notes-page">
            <h1>Notes</h1>
            <p>Capture your ideas and study notes.</p>

            <div className="note-form">
                <input type="text" placeholder="Note title..." 
                value={title} onChange={(e)=>setTitle(e.target.value)} />

                <textarea placeholder="Write your note..." value={content} 
                onChange={(e)=>setContent(e.target.value)}>

                </textarea>

                <button onClick={addNote}>
                    {editingIndex !== null ? "Update Note" : "+ Add Note"}
                </button>
            </div>

            <div className="notes-list">
                {notes.map((notes,index)=>(
                    <div className="note-card" key={index}>
                        <h3>{notes.title}</h3>
                        <p>{notes.content}</p>

                         <button className="edit-note-btn" onClick={()=>editNote(index)}>
                            Edit
                         </button>

                        <button className="delete-note-btn" onClick={()=>deleteNote(index)}>
                            Delete
                        </button>
                       
                    </div>
                )
                )}
            </div>


        </div>
    );
}

export default Notes;