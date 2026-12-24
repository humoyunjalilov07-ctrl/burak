import express from 'express'
import restourantController from './controllers/restourant.controller'

const routerAdmin = express.Router()

routerAdmin.get('/', restourantController.goHome)

routerAdmin.get('/login', restourantController.getLogin)

routerAdmin.get('/signup', restourantController.getSignup)

export default routerAdmin
