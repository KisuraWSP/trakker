import '../App.css'
import { useNavigate } from '@solidjs/router'

function App() {
  const navigate = useNavigate();

  const gotoHome = () => {
    navigate('/home', { replace: true });
  }

  const gotoCreateTodo = () => {
    navigate('/create-todo', { replace: true });
  }

  const gotoUpdateTodo = () => {
      navigate('/update-todo', { replace: true })
  }

  return (
    <>
      <div class="shrink-5">  
        <div class="shrink-3 flex flex-col items-center justify-center m-6 p-6 border-2 border-pretty rounded-lg">
          <h1 class="font-serif text-9xl">Trakker</h1>
          <p class="text-center m-6 text-2xl text-pretty">
            This application is a basic todo application which is full stack
            which uses solidjs, typescript, tailwindcss, and vite on the frontend
            and uses nodejs, express, mongodb, and mongoose on the backend.          
          </p>
        </div>
        <div class="grid grid-flow-col grid-rows-3 gap-3 w-auto content-center m-6" >
            <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full text-xl" onclick={gotoHome}>
              Home
            </button>
            <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full text-xl" onclick={gotoCreateTodo}>
              Create Todo
            </button>
        </div>
      </div>
    </>
  )
}

export default App
