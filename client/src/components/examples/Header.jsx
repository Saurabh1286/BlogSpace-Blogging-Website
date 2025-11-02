import Header from './Header';

export default function HeaderExample() {
  const mockUser = {
    id: '1',
    username: 'johndoe',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
  };

  return (
    <div className="min-h-screen">
      <Header 
        user={mockUser} 
        onLogout={() => console.log('Logout clicked')} 
      />
      <div className="p-8">
        <p className="text-muted-foreground">Header with logged in user</p>
      </div>
    </div>
  );
}
