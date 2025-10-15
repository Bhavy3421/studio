'use client';

import { useApp } from '@/context/app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Trash2, Briefcase } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

type FormattedBooking = {
  service: {
    id: number;
    name: string;
    price: number;
  };
  date: string;
  status: 'Pending' | 'Completed';
};

export default function BookingsPage() {
  const { bookings, removeBooking, isAuthenticated } = useApp();
  const [formattedBookings, setFormattedBookings] = useState<FormattedBooking[]>([]);

  useEffect(() => {
    // Format dates on the client to avoid hydration mismatch
    setFormattedBookings(
      bookings.map(booking => ({
        ...booking,
        date: new Date(booking.date).toLocaleDateString(),
      }))
    );
  }, [bookings]);

  if (!isAuthenticated) {
     return (
      <div className="container mx-auto px-6 lg:px-8 py-16 text-center">
        <Briefcase className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-4xl font-headline">
          Please Log In
        </h1>
        <p className="mt-4 text-base text-muted-foreground">
          You need to be logged in to view your bookings.
        </p>
        <Button asChild className="mt-6">
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 lg:px-8 py-12">
      <h1 className="font-headline text-4xl font-bold mb-8">My Bookings</h1>
      <Card className="bg-card/50">
        <CardHeader>
          <CardTitle>Your Scheduled Services</CardTitle>
          <CardDescription>
            Here are all the services you've booked.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {formattedBookings.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Date Booked</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {formattedBookings.map((booking) => (
                  <TableRow key={booking.service.id}>
                    <TableCell className="font-medium">{booking.service.name}</TableCell>
                    <TableCell>{booking.date}</TableCell>
                    <TableCell>
                      <Badge variant={booking.status === 'Completed' ? 'default' : 'secondary'}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                    <TableCell>₹{booking.service.price}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => removeBooking(booking.service.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Briefcase className="mx-auto h-12 w-12" />
              <h3 className="mt-4 text-lg font-semibold text-white">No Bookings Yet</h3>
              <p className="mt-2 text-sm">You haven't booked any services. Find one today!</p>
              <Button asChild className="mt-4">
                <Link href="/services">Browse Services</Link>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
