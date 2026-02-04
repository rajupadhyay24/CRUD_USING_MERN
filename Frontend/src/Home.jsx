import {useContext} from 'react';
import { UserContext } from './UserContext';

const Home=()=>{
    const {user} = useContext(UserContext);

    return(
        <h1>This is the first user :{user}</h1>
    )
}

export default Home;