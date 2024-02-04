import dev from '../env.dev.json'
import uat from '../env.uat.json'
import prod from '../env.prod.json'
import { current } from '../env.current.json'
export default env = (current==='dev' ? dev : current==='uat' ? uat : prod)