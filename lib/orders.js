import {one,run} from './db.js'
import {token} from './password.js'
import {requireThat} from './validation.js'
export const listing=id=>one('SELECT products.*,users.name,users.slug FROM products JOIN users ON users.id=products.owner WHERE products.id=? AND live=1',id)
