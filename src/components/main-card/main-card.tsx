import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Typography,
} from '@mui/material';

export function MainCard() {
  return (
    <Card sx={{ minWidth: 275 }}>
      <CardHeader
        title="Main Header"
        subheader={new Date().toDateString()}
        slotProps={{
          subheader: {
            className: 'text-secondary',
          },
        }}
      />
      <CardContent>
        <Typography>Hello there 👋🏻</Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  );
}
