import { motion } from "framer-motion";

const HomePage = () => {
	return (
		// 使用 motion 组件来测试 Framer Motion
		<motion.div
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.5 }}
			className='text-center'
		>
			<h1 className='text-4xl font-bold'>Home Page</h1>
			<p className='mt-4 text-lg'>Welcome to React template!</p>
		</motion.div>
	);
};
export default HomePage;
