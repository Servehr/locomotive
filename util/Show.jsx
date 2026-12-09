export const Show = ({display, color, textSize='15px'})  =>
{
  
  return (
        <h4 
            style={{fontSize: textSize, color: color}}
        >
            {display}
        </h4>
  );
}
