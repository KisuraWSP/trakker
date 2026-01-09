import { useNavigate } from "@solidjs/router"

function NavBar() {

    const navigate = useNavigate()

    const gotoApp = () => {
        navigate('/', { replace: true })
    }

    const gotoHome = () => {
        navigate('/home', { replace: true })
    }
    
    const gotoCreateTodo = () => {
        navigate('/create-todo', { replace: true })
    }

    return (
        <header
            class="fixed inset-x-0 top-0 z-30 mx-auto w-sm max-w-screen-md border border-gray-100 bg-white/80 py-3 shadow backdrop-blur-lg md:top-6 md:rounded-3xl lg:max-w-screen-lg">
            <div class="px-4">
                <div class="flex items-center justify-between">
                    <div class="hidden md:flex md:items-center md:justify-center md:gap-5">
                        <a aria-current="page"
                            class="inline-block rounded-lg px-2 py-1 text-sm font-medium text-gray-900 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
                            onclick={gotoApp}>App</a>
                        <a class="inline-block rounded-lg px-2 py-1 text-sm font-medium text-gray-900 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
                            onclick={gotoHome}>Home</a>
                        <a class="inline-block rounded-lg px-2 py-1 text-sm font-medium text-gray-900 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
                            onclick={gotoCreateTodo}>Create ToDo</a>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default NavBar