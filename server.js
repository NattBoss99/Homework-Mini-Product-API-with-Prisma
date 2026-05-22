import express from "express";
import usersRoutes from './routes/users.routes.js';
import postsRoutes from './routes/posts.routes.js';
import productsRoutes from './routes/products.routes.js';
import categoriesRoutes from './routes/categories.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/users", usersRoutes);

app.use("/posts", postsRoutes);

app.use("/products", productsRoutes);

app.use("/categories", categoriesRoutes);

app.listen(PORT, ()=>{
    console.log(`Server is running at http://localhost:${PORT}`)
});
