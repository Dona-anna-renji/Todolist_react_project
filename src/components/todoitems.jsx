import './CSS/todoitems.css'
import tick from './Assets/tick.png';
import cross from './Assets/cross.png';
import not_tick from './Assets/not_tick.png';

const Todoitems = ({ no, display, text, setTodos }) => {

  const deleteTodo = () => {
    let data = JSON.parse(localStorage.getItem("todos"));
    data = data.filter((todo) => todo.no !== no);
    localStorage.setItem("todos", JSON.stringify(data));
    setTodos(data);
  };

  const toggle = () => {
    let data = JSON.parse(localStorage.getItem("todos"));

    for (let i = 0; i < data.length; i++) {
      if (data[i].no === no) {
        data[i].display = data[i].display === "" ? "line-through" : "";
        break;
      }
    }

    localStorage.setItem("todos", JSON.stringify(data));
    setTodos(data);
  };

  return (
    <div className='todoitems'>
      <div className={`todoitems-container ${display}`} onClick={toggle}>
        {display === "" 
          ? <img src={not_tick} alt="not done" /> 
          : <img src={tick} alt="done" />
        }
        <div className="todoitems-text">{text}</div>
      </div>

      <img
        onClick={deleteTodo}
        className='todoitems-cross-icon'
        src={cross}
        alt="delete"
      />
    </div>
  );
};

export default Todoitems;
