import  './InputData.css'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
// import "tailwindcss";
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';


export default function ColorButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button color="secondary">Secondary</Button>
      <Button variant="contained" color="success">
        Success
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>
      
    </Stack>
  );
}






// export default function InputData() {
  

//   return (
//     <>
//       <div>
// <input className='input'>
// </input>

//       </div>
//     </>
//   )
// }