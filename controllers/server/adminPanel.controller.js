import { log } from "console";
import Movie from "../../models/movie.model.js";
import fs from 'fs/promises';

export const deshboard = (req, res) => {
    return res.render('./server/index.ejs');
}

export const addMoviePage = (req, res) => {
    return res.render('./server/pages/addMovie.ejs');
}

export const addMovie = async (req, res) => {
    try {
        req.body.image = req.file.path;
        let data = await Movie.create(req.body);
        console.log(data);
        return res.redirect(req.get('Referrer') || '/');
    } catch (error) {
        return res.redirect(req.get('Referrer') || '/');
    }
}

export const viewMoviePage = async (req, res) => {
    try {
        let movie = await Movie.find({})
        return res.render('./server/pages/viewMovie.ejs', { movie })

    } catch (error) {
        console.log(error);
        return res.render('./server/pages/viewMovie.ejs', { movie: [] })
    }
}
export const deleteMovie = async (req, res) => {
  try {
    let { id } = req.params;
    let movie = await Movie.findByIdAndDelete(id);

    // If image exists then delete
    if (movie && movie.image) {
      try {
        await fs.unlink(movie.image);
      } catch (err) {
        console.log("Image deletion error:", err);
      }
    }

    return res.redirect(req.get('Referrer') || '/');
  } catch (error) {
    console.log(error);
    return res.redirect(req.get('Referrer') || '/');
  }
};

export  const editMovie =async(req,res)=>{
    try {
        let {id} =req.params;
        let movie = await Movie.findById(id);
       return res.render('./server/pages/editMovie.ejs',{movie});
       
    } catch (error) {
        console.log(error);
        
     return res.render('./server/pages/editMovie.ejs', { movie: [] })

    }
}

export const updateMovie = async (req, res) => {
  try {
    let { id } = req.params;
    let movie = await Movie.findById(id);

    if (req.file) {
      try { await fs.unlink(movie.image); } catch (err) {}
      req.body.image = req.file.path;
    } else {
      req.body.image = movie.image;
    }

    await Movie.findByIdAndUpdate(id, req.body);
    return res.redirect('/admin/view-movie');
  } catch (error) {
    console.log(error);
    return res.redirect('/admin/view-movie');
  }
};
