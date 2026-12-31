import { Request, Response } from 'express'
import { MemberType } from '../libs/enums/member.enum'
import { T } from '../libs/types/common'
import { LoginInput, MemberInput } from '../libs/types/member'
import MemberService from '../models/Member.service'

const memberService = new MemberService()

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

restourantController.processSignup = async (req: Request, res: Response) => {
	try {
		console.log('processSignup')

		const newMember: MemberInput = req.body
		newMember.memberType = MemberType.RESTOURANT

		const result = await memberService.processSignup(newMember)
		// TODO: Consider SESSIONSs AUTHENTICATION later

		res.send(result)
	} catch (err) {
		console.log('Error, processSignup', err)
		res.send(err)
	}
}

restourantController.processLogin = async (req: Request, res: Response) => {
	try {
		console.log('processLogin')
		console.log('body:', req.body)
		const input: LoginInput = req.body

		const result = await memberService.processLogin(input)

		// TODO: Consider SESSIONSs AUTHENTICATION  later
		res.send(result)
	} catch (err) {
		console.log('Error, processLogin', err)
		res.send(err)
	}
}

export default restourantController
