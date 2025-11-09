import { Router } from "express";
import { addMoviePage, deshboard, addMovie,viewMoviePage, deleteMovie, editMovie, updateMovie } from "../../controllers/server/adminPanel.controller.js";
import imageUpload from "../../middlewares/imageUpload.js";

const adminPanelRouter = Router();

adminPanelRouter.get('/',deshboard);
adminPanelRouter.get('/add-movie',addMoviePage);
adminPanelRouter.post('/add-movie',imageUpload,addMovie);
adminPanelRouter.get('/view-movie',viewMoviePage);
adminPanelRouter.get('/delete/:id',deleteMovie)
adminPanelRouter.get('/edit/:id',editMovie)
adminPanelRouter.post('/edit/:id', imageUpload, updateMovie);



export default adminPanelRouter;