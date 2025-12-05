import express from 'express';
import {
  signup,
  signin,
  signOut
} from '../controllers/auth.controller.js';

const router = express.Router();

// These are request end points
router.post('/signup', signup);
router.post('/signin', signin);
router.get('/signout', signOut);

export default router;   

//  In express to define request end points from two  ways 
// 1. To define  router object (It is a helper of express server object)  eg. router.post, router.get etc.
// 2. To define though the app object (express server object)