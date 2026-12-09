export default function kilometer(distance) 
{
    return distance.toLocaleString('en-US', 
      {
        style: 'unit',
        unit: 'kilometer',
        unitDisplay: 'short' // options: 'short', 'long', 'narrow'
      }
    );
}