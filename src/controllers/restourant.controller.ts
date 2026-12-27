import { Request, Response } from 'express'
import { T } from '../libs/types/common'

const restourantController: T = {}

restourantController.goHome = (req: Request, res: Response) => {
	try {
		console.log('goHome')
		res.send('Home page')
		//send | json | redirect | end | render
	} catch (err) {
		console.log('Error, goHome', err)
	}
}

restourantController.getLogin = (req: Request, res: Response) => {
	try {
		console.log('getLogin')
		res.send('Login page')
	} catch (err) {
		console.log('Error, getLogin', err)
	}
}
restourantController.getSignup = (req: Request, res: Response) => {
	try {
		console.log('getSignup')
		res.send('Signup page')
	} catch (err) {
		console.log('Error, getSignup', err)
	}
}

restourantController.processLogin = (req: Request, res: Response) => {
	try {
		console.log('processLogin')
		res.send('DONE')
	} catch (err) {
		console.log('Error, processLogin', err)
	}
}

restourantController.processSignup = (req: Request, res: Response) => {
	try {
		console.log('processSignup')
		res.send('DONE')
	} catch (err) {
		console.log('Error, processSignup', err)
	}
}

export default restourantController
