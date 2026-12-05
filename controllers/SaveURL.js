import url from "../models/url.js";
import { generateShortId } from "../utils/keys.js";

export const saveURL = async (req, res) => {
   try {
     const { longurl } = req.body;
    
        const shortId = generateShortId();
        const nanourl = new url({longurl: longurl, shorturl: shortId});
        await nanourl.save();
        const shorturl = `http://localhost:3000/${shortId}`;
        res.status(200).json({
          ok : true,
          shorturl : shorturl,
    });
      } catch (error) {
        console.log(error);
          res.status(500).json({
          ok : false,
          err : error,
         });
     }
};
