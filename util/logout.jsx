import { logout } from '@/actions/auth/login.action';
import { useStore } from '@/state/store';
import { useRouter } from 'next/navigation';
import { BsPerson } from "react-icons/bs";
import { MdLogout } from "react-icons/md";
import './util.css'


export function Logout({ onClick, logOutOnly = true })
{
   const router = useRouter()
   const userInfo = useStore((state) => state)

   const logSessionOut = async () => 
   {   
     const logUserOut = await logout()
     if(logUserOut === 'successful')
     {
        userInfo.setFirstname('')
        userInfo.setSurname('')
        userInfo.setEmail('')
        userInfo.setPhone('')
        userInfo.setMode('')
        userInfo.setCompanyName('')
        userInfo.setRcNumber('')
        userInfo.setCompanyAddress('')
        onClick()
     }
   }

   return (
    <>
      { 
        userInfo.getFirstname() &&
        <li 
          className="flex w-100"
          onClick={
            () => {
              router.push('/dashboard')
            }
          }        
        >
          <a
            data-bs-toggle="modal"
            data-bs-target="#popup_bid2 colorText"
            style={{ fontSize: '14px' }}
          >
          <BsPerson
              size={25} style={{ marginRight: '10px' }} className='colorText'
            />
          </a>
        </li>
      }
      {
        userInfo.getFirstname() &&
        <li 
          className="flex-col colorText w-100"         
          onClick={
          () => {
            logSessionOut()
          }
          }
        >
          <a
            data-bs-toggle="modal"
            data-bs-target="#popup_bid2" 
            style={{ fontSize: '14px' }}
            className='w-100 flex-col justify-content-center align-items-center'
          >
          <span 
            className='flex text-align-center fw-bold'
            style={{ fontSize: '14px' }}
          >
            { userInfo.firstname }
          </span>
          <div className='flex justify-content-left'>
            <MdLogout size={20} className='colorText'/> 
            <span style={{ fontSize: '14px' }}>Logout</span>
          </div>
          </a>
        </li>
      }
    </> 
   )
   
}