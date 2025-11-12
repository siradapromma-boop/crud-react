import  React ,{useState , useEffect }from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography  from '@mui/material/Typography';
import  Button  from '@mui/material/Button';
import  Paper  from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Avatar from '@mui/material/Avatar';
import Link from '@mui/material/Link';


export default function Users() {
    const [items, setItems] = useState([]);

    useEffect(() => {
    fetch("https://www.melivecode.com/api/users")
      .then(res => res.json())
      .then(
        (result) => {
          setItems(result);
        },
      )
  }, [])

const items2 = [{"id":1,"fname":"Dream","lname":"Siladaa","username":"karn.yong","avatar":"https://www.melivecode.com/users/1.png"},{"id":2,"fname":"Ivy","lname":"Cal","username":"ivy.cal","avatar":"https://www.melivecode.com/users/2.png"},{"id":3,"fname":"Walter","lname":"Beau","username":"walter.beau","avatar":"https://www.melivecode.com/users/3.png"},{"id":4,"fname":"Gayla","lname":"Bertrand","username":"gayla.bertrand","avatar":"https://www.melivecode.com/users/4.png"},{"id":5,"fname":"Benjamin","lname":"Chaz","username":"benjamin.chaz","avatar":"https://www.melivecode.com/users/5.png"},{"id":6,"fname":"Delia","lname":"Robin","username":"delia.robin","avatar":"https://www.melivecode.com/users/6.png"},{"id":7,"fname":"Hector","lname":"Graves","username":"hector.graves","avatar":"https://www.melivecode.com/users/7.png"},{"id":8,"fname":"Diego","lname":"Greene","username":"diego.greene","avatar":"https://www.melivecode.com/users/8.png"},{"id":9,"fname":"Izzie","lname":"Mooney","username":"izzie.mooney","avatar":"https://www.melivecode.com/users/9.png"},{"id":10,"fname":"Romeo","lname":"Garner","username":"romeo.garner","avatar":"https://www.melivecode.com/users/10.png"},{"id":11,"fname":"Adrian","lname":"Faisal","username":"adrian.faisal","avatar":"https://www.melivecode.com/users/11.png"},{"id":12,"fname":"Katarina","lname":"Aba","username":"katarina.aba","avatar":"https://scontent.fbkk12-2.fna.fbcdn.net/v/t39.30808-1/482070595_1160502632436241_6867240804643754517_n.jpg?stp=cp0_dst-jpg_s80x80_tt6&_nc_cat=104&ccb=1-7&_nc_sid=e99d92&_nc_ohc=3fnFazJJLo0Q7kNvwFhv9ZM&_nc_oc=AdlxP-BrtI1ztYWobk9UuBOa8BQnC6fGJzocqISWeSjkyLKFJL9WXGXZnRM0sUHS7Yv50y_c8IYrx5PRfhjiC3Z9&_nc_zt=24&_nc_ht=scontent.fbkk12-2.fna&_nc_gid=mmRoCYi2nX5UpgF0TL1_gA&oh=00_AfgBziY2nYYAP73dNIBR2G_g9BMI7cY9ZVG68KNS5OcGsQ&oe=690C9BA5"}];

  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="lg" sx={{p : 2}}> 
        <Paper sx={{ p :2 }}>
            <Box display="flex">
            <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6" gutterBottom component="div">
                    Users
                </Typography>
            </Box>
            <Box>
                 <Link href="create">
                <Button variant ="contained">CREATE</Button>
                </Link>
            </Box>
        </Box>
        <TableContainer component={Paper}>
             <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell align="center">photo</TableCell>
            <TableCell align="right">Name</TableCell>
            <TableCell align="right">Last Name</TableCell>
            <TableCell align="right">login</TableCell>
            <TableCell align="right">Action</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items2.map((row) => (
            <TableRow
              key={row.name}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {row.id}
              </TableCell>
              <TableCell align="center">
                <Box display="flex"justifyContent="center">
                    <Avatar alt={row.username}  src={row.avatar} />
                </Box>
                
                
        
                </TableCell>
              <TableCell align="right">{row.fname}</TableCell>
              <TableCell align="right">{row.lname}</TableCell>
              <TableCell align="right">{row.username}</TableCell>
              <TableCell align="right"></TableCell>
              
              
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>

        </Paper>

     
      </Container>
    </React.Fragment>
  );
}