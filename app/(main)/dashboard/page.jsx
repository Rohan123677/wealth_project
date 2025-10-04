import { Card, CardContent } from '@/components/ui/card';
import { CreateAccountDrawer } from '@/components/ui/create-account-drawer';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import AccountCard from './_components/account-card';
import { getUserAccounts } from '@/actions/dashboard';

async function DashboardPage() {
  let accounts = [];
  
  try {
    accounts = await getUserAccounts();
    if (!Array.isArray(accounts)) {
      console.error("getUserAccounts did not return an array:", accounts);
      accounts = [];
    }
   
  } catch (error) {
     console.error("Error fetching user accounts:", error);

  }



  return (
    <div className="px-5">
      {/* Welcome message for new users */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Your Dashboard</h1>
        <p className="text-gray-600">Manage your accounts and track your financial progress.</p>

      </div>

      {/* Stock Dashboard Button */}
      <div className="mb-8">
        <Link href="/dashboard/stock">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            View Stock Dashboard
          </Button>
        </Link>
      </div>

      {/* Accounts grid  */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <CreateAccountDrawer>
          <Card className="hover:shadow-md transition-shadow cursor-pointer border-dashed">
            <CardContent className="flex flex-col items-center justify-center text-muted-foreground h-full pt-5">
              <Plus className="h-10 w-10 mb-2 " />
              <p className="text-sm font-medium">Add New Account</p>
            </CardContent>
          </Card>
        </CreateAccountDrawer>
        {accounts.length > 0 &&
          accounts.map((account) => {
            if (!account || !account.id) {
              console.error("Invalid account object:", account);
              return null;
            }
            return <AccountCard key={account.id} account={account} />;
          })}
      </div>
    </div>
  );
}

export default DashboardPage;
