export default function Message({msg, status, customStyle, color='#d1df10', size='11px'}) 
{

    const style = `w-100 ${status} ${customStyle}`

    return (
      <>
          {
              msg && <div className={`${style}`} style={{ color: color, fontSize: size }}
              >
                  {msg}  
              </div>
          }
      </>
    )
}
