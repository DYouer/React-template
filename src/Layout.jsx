import { Outlet, Link } from "react-router-dom";

export default function Layout() {
	return (
		<div className='min-h-screen flex flex-col items-center bg-gray-100'>
			{/* 导航栏 */}
			<nav className='w-full bg-white shadow-md p-4 mb-8'>
				<ul className='flex justify-center gap-6'>
					<li>
						<Link
							to='/'
							className='text-gray-700 hover:text-blue-500 font-medium'
						>
							Home
						</Link>
					</li>
					<li>
						<Link
							to='/about'
							className='text-gray-700 hover:text-blue-500 font-medium'
						>
							About
						</Link>
					</li>
				</ul>
			</nav>

			{/* 页面内容出口 */}
			<main className='grow container mx-auto px-4'>
				<Outlet />
			</main>

			{/* 页脚 (可选) */}
			<footer className='w-full p-4 mt-8 text-center text-gray-500 text-sm'>
				我的项目模板
			</footer>
		</div>
	);
}
