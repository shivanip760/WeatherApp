import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import Alert from '@mui/material/Alert';

export default function Buttons() {
  let handleClick=()=>{
    console.log("Button was clicked");
  };

  return (
    <>
         <h2>Basics of Material UI</h2>    
          <Button variant="contained" onClick={handleClick}>Click Me!</Button><br></br><br></br>
          <Button variant="contained" onClick={handleClick} disabled>Click Me!</Button><br></br><br></br>
          <Button variant="contained" onClick={handleClick} color='success'>Click Me!</Button><br></br><br></br>
          <Button variant="contained" onClick={handleClick} color='error' size='small'>Click Me!</Button><br></br><br></br>
          <Button variant="outlined" onClick={handleClick} startIcon={<DeleteIcon />}>Delete</Button><br></br><br></br>
           <Alert severity="error">Delete option is given.</Alert>
    </>
  )
}