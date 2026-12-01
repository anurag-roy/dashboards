'use client';

import { useId } from 'react';
import { CircleCheck, Plus } from 'lucide-react';
import { Button } from '@workspace/ui/components/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@workspace/ui/components/dialog';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@workspace/ui/components/drawer';
import { Input } from '@workspace/ui/components/input';
import { Label } from '@workspace/ui/components/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@workspace/ui/components/select';
import { Separator } from '@workspace/ui/components/separator';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@workspace/ui/components/table';

import { useMediaQuery } from '@/lib/use-media-query';

const lineItems = [
  {
    name: 'Starter Tier (Start-Up Discount)',
    quantity: 1,
    unit: '$90',
    price: '$90',
  },
  {
    name: 'Bank & CPA Integration',
    quantity: 1,
    unit: '$25',
    price: '$25',
  },
  {
    name: 'Corporate Card (VISA World Elite)',
    quantity: 2,
    unit: '$45',
    price: '$90',
  },
] as const;

const states = [
  { value: 'colorado', label: 'Colorado' },
  { value: 'florida', label: 'Florida' },
  { value: 'georgia', label: 'Georgia' },
  { value: 'delaware', label: 'Delaware' },
  { value: 'hawaii', label: 'Hawaii' },
] as const;

function AddCardFields({ idPrefix }: { idPrefix: string }) {
  const nameId = `${idPrefix}-name`;
  const numberId = `${idPrefix}-number`;
  const expiryId = `${idPrefix}-expiry`;
  const cvvId = `${idPrefix}-cvv`;

  return (
    <div className='mt-5 space-y-4'>
      <div className='space-y-2'>
        <Label htmlFor={nameId}>Cardholder name</Label>
        <Input id={nameId} placeholder='Ada Lovelace' />
      </div>
      <div className='space-y-2'>
        <Label htmlFor={numberId}>Card number</Label>
        <Input id={numberId} placeholder='**** **** **** 1234' />
      </div>
      <div className='grid grid-cols-2 gap-3'>
        <div className='space-y-2'>
          <Label htmlFor={expiryId}>Expiry date</Label>
          <Input id={expiryId} placeholder='MM/YY' />
        </div>
        <div className='space-y-2'>
          <Label htmlFor={cvvId}>CVV</Label>
          <Input id={cvvId} placeholder='123' />
        </div>
      </div>
    </div>
  );
}

function AddCardOverlay() {
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const id = useId();
  const trigger = (
    <Button className='gap-2'>
      <Plus className='size-4' aria-hidden='true' />
      Add card
    </Button>
  );

  if (isDesktop) {
    return (
      <Dialog>
        <DialogTrigger render={trigger} />
        <DialogContent className='sm:max-w-lg'>
          <form
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <DialogHeader>
              <DialogTitle>Add payment card</DialogTitle>
              <DialogDescription>Enter card details to add a new payment method.</DialogDescription>
            </DialogHeader>
            <AddCardFields idPrefix={`${id}-desktop`} />
            <DialogFooter className='mt-6'>
              <DialogClose render={<Button type='button' variant='secondary' />}>Cancel</DialogClose>
              <Button type='submit'>Add card</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent>
        <form
          className='flex min-h-0 flex-col'
          onSubmit={(event) => {
            event.preventDefault();
          }}
        >
          <DrawerHeader className='text-left'>
            <DrawerTitle>Add payment card</DrawerTitle>
            <DrawerDescription>Enter card details to add a new payment method.</DrawerDescription>
          </DrawerHeader>
          <div className='min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-4 pb-4'>
            <AddCardFields idPrefix={`${id}-mobile`} />
          </div>
          <DrawerFooter className='border-t border-border/70'>
            <DrawerClose asChild>
              <Button type='button' variant='secondary'>
                Cancel
              </Button>
            </DrawerClose>
            <Button type='submit'>Add card</Button>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}

export default function BillingPage() {
  return (
    <div className='space-y-8'>
      <section aria-labelledby='billing-overview-heading' className='grid grid-cols-1 gap-8 md:grid-cols-3'>
        <div>
          <h2 id='billing-overview-heading' className='font-semibold text-foreground'>
            Billing
          </h2>
          <p className='mt-2 text-sm leading-6 text-muted-foreground'>
            Overview of your current billing cycle and usage-based charges.
          </p>
        </div>

        <div className='space-y-4 md:col-span-2'>
          <p className='text-sm font-medium text-foreground'>Current billing cycle (Aug 31 - Sep 30, 2024)</p>
          <div className='overflow-hidden rounded-3xl border border-border/70 bg-card'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead className='text-right'>Quantity</TableHead>
                  <TableHead className='text-right'>Unit price</TableHead>
                  <TableHead className='text-right'>Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lineItems.map((item) => (
                  <TableRow key={item.name}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell className='text-right tabular-nums'>{item.quantity}</TableCell>
                    <TableCell className='text-right tabular-nums'>{item.unit}</TableCell>
                    <TableCell className='text-right tabular-nums'>{item.price}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableHead colSpan={3} className='text-right font-normal text-muted-foreground'>
                    Subtotal
                  </TableHead>
                  <TableCell className='text-right font-medium tabular-nums'>$205.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableHead colSpan={3} className='text-right font-normal text-muted-foreground'>
                    VAT (7.7%)
                  </TableHead>
                  <TableCell className='text-right font-medium tabular-nums'>$15.80</TableCell>
                </TableRow>
                <TableRow>
                  <TableHead colSpan={3} className='text-right text-foreground'>
                    Total
                  </TableHead>
                  <TableCell className='text-right text-foreground tabular-nums'>$220.80</TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
          <p className='text-xs text-muted-foreground'>
            Includes 10,000 trackable expenses/month and USD 0.10 for each additional expense.
          </p>
        </div>
      </section>

      <Separator />

      <section aria-labelledby='payment-method-heading' className='grid grid-cols-1 gap-8 md:grid-cols-3'>
        <div>
          <h2 id='payment-method-heading' className='font-semibold text-foreground'>
            Payment method
          </h2>
          <p className='mt-2 text-sm leading-6 text-muted-foreground'>
            Payments are charged to the card(s) listed below.
          </p>
        </div>

        <div className='space-y-4 md:col-span-2'>
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <p className='text-sm font-medium text-foreground'>Cards</p>
            <AddCardOverlay />
          </div>

          <div className='overflow-hidden rounded-3xl border border-border/70 bg-card'>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Provider</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Number (Last 4)</TableHead>
                  <TableHead>Exp. Date</TableHead>
                  <TableHead className='text-right'>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>MasterCard</TableCell>
                  <TableCell>
                    <span className='inline-flex items-center gap-1.5 text-foreground'>
                      <CircleCheck className='size-4 text-primary' aria-hidden='true' />
                      Active
                    </span>
                  </TableCell>
                  <TableCell>Credit</TableCell>
                  <TableCell className='tabular-nums'>**** 1234</TableCell>
                  <TableCell className='tabular-nums'>01/2028</TableCell>
                  <TableCell className='text-right'>
                    <Button variant='ghost' size='sm'>
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      <Separator />

      <section aria-labelledby='billing-address-heading' className='grid grid-cols-1 gap-8 md:grid-cols-3'>
        <div>
          <h2 id='billing-address-heading' className='font-semibold text-foreground'>
            Billing address
          </h2>
          <p className='mt-2 text-sm leading-6 text-muted-foreground'>Add a postal address to appear on invoices.</p>
        </div>

        <div className='md:col-span-2'>
          <form
            className='space-y-4 rounded-3xl border border-border/70 bg-card p-4 sm:p-6'
            onSubmit={(event) => {
              event.preventDefault();
            }}
          >
            <div className='space-y-2'>
              <Label htmlFor='address-line-1'>Address line 1</Label>
              <Input id='address-line-1' defaultValue='8272 Postal Way' />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='address-line-2'>Address line 2</Label>
              <Input id='address-line-2' placeholder='Suite, floor, building' />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='city'>City</Label>
              <Input id='city' defaultValue='Denver' />
            </div>
            <div className='grid grid-cols-1 gap-3 sm:grid-cols-2'>
              <div className='space-y-2'>
                <Label htmlFor='state'>State</Label>
                <Select defaultValue={states[0].value} items={states}>
                  <SelectTrigger id='state' className='w-full'>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent align='start'>
                    {states.map((state) => (
                      <SelectItem key={state.value} value={state.value} label={state.label}>
                        {state.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className='space-y-2'>
                <Label htmlFor='postal-code'>Postal code</Label>
                <Input id='postal-code' defaultValue='63001' inputMode='numeric' />
              </div>
            </div>
            <div className='flex justify-end'>
              <Button type='submit'>Update address</Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
