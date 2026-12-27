import express from 'express'
import morgan from 'morgan'
import path from 'path'
import router from './router'
import routerAdmin from './router-admin'
import { MORGAN_FORMAT } from './libs/config'

/**1- Etrance **/
const app = express()
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(morgan(MORGAN_FORMAT))

/**2- Sessions **/

/**3- Views **/
app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')
/**4- Routers **/ //==============// Middleware Design Pattern

app.use('/admin', routerAdmin) //EJS
app.use('/', router) //REACT

export default app // module.exports =export default
