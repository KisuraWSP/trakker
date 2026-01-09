import '../App.css'
import { createEffect, createSignal, For, lazy } from 'solid-js'
import axios from 'axios'

const NavBar = lazy(() => import('../components/NavBar.tsx'))

function Home() {
  const [todo, setTodo] = createSignal([])

  createEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:5000/home')
        setTodo(response.data.todoItem)
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }
    fetchData()
  })

  return (
    <>  
        <NavBar/>
        <br/><br/>
        <br/><br/>
        <br/><br/>
        <div class="shadow-lg rounded-lg overflow-hidden mx-4 md:mx-10">
          <table class="w-full table-fixed">
              <thead>
                  <tr class="bg-gray-100">
                      <th class="w-1/4 py-4 px-6 text-left text-gray-600 font-bold uppercase">Title</th>
                      <th class="w-1/4 py-4 px-6 text-left text-gray-600 font-bold uppercase">Category</th>
                      <th class="w-1/4 py-4 px-6 text-left text-gray-600 font-bold uppercase">Details</th>
                  </tr>
              </thead>
              <tbody class="bg-white">
                <For each={todo()}>
                  {(item) => (
                    <tr>
                      <td class="py-4 px-6 border-b border-gray-200">{item.title}</td>
                      <td class="py-4 px-6 border-b border-gray-200 truncate">{item.category}</td>
                      <td class="py-4 px-6 border-b border-gray-200">{item.details}</td>
                    </tr>
                  )}
                </For>
              </tbody>
          </table>
      </div>
    </>
  )
}

export default Home