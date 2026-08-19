#include<iostream>
using namespace std;
int main()
{   
    int n;
    cout << "Enter the n : ";
    cin >> n;
    int sum=0;
    int count=0;
    int ld=0;
   while(n!=0)
   if(n%2==0)
   {    ld=n%10;
       sum=sum+n%10;
       n=n/10;
   }
   else
   {
    sum+=ld;
     
   }
   cout<<count;
   cout<<sum;

}

     

    
        
                