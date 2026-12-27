import express from 'express'
import restourantController from './controllers/restourant.controller'
const routerAdmin = express.Router()
/** Restourant */

routerAdmin.get('/', restourantController.goHome)
routerAdmin
	.get('/login', restourantController.getLogin)
	.post('/login', restourantController.processLogin)
routerAdmin
	.get('/signup', restourantController.getSignup)
	.post('/signup', restourantController.processSignup)

/** Product */

/** User  */

export default routerAdmin
