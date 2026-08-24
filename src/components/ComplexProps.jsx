function UserProfileCard({ user, theme, actions }) {
  return (
    <div
      className={`p-6 rounded-xl ${theme.backgroundColor} ${theme.textColor}`}
    >
      <div>{user.avatar}</div>
      <span>{user.role}</span>
      <span>
        {user.stats && (
          <div>
            {Object.entries(user.stats).map(([key, value]) => (
              <div key={key}>
                {key} : {value}
              </div>
            ))}
          </div>
        )}
      </span>
    </div>
  );
}

function ComplexProps() {
  const users = [
    {
      user: {
        name: "Reeju Neupane",
        email: "reeju@gmail.com",
        avatar: "👩🏻‍🦰",
        role: "Admin",
        status: "Active",
        stats: {
          posts: 122,
          followers: 15673,
          following: 204,
        },
      },
      theme: {
        backgroundColor: "bg-gradient-to-br from purple-100 to-blue-100",
        textColor: "text-gray-800",
        avatarBg: "bg-purple-300",
        badgeBg: "bg-purple-200",
      },
      actions: {
        primary: {
          label: "View Profile",
          onClick: () => setMessage("Viewing Reeju's profile"),
          className: "bg-purple-500 text-white hover:bg-purple-600",
        },
        secondary: {
          label: "Message",
          onClick: () => setMessage("Opening message to Reeju"),
          className: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        },
      },
    },
    {
      user: {
        name: "Andrew Garfield",
        email: "andrew@gmail.com",
        avatar: "👨‍💻",
        role: "Developer",
        status: "Online",
        stats: {
          projects: 45,
          commits: 1287,
          reviews: 63,
        },
      },
      theme: {
        backgroundColor: "bg-gradient-to-br from green-100 to-pink-100",
        textColor: "text-gray-800",
        avatarBg: "bg-green-300",
        badgeBg: "bg-green-200",
      },
      actions: {
        primary: {
          label: "View Profile",
          onClick: () => setMessage("Viewing Andrew's profile"),
          className: "bg-green-500 text-white hover:bg-green-600",
        },
        secondary: {
          label: "Message",
          onClick: () => setMessage("Opening message to Andrew"),
          className: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        },
      },
    },
  ];

  return (
    <div className="space-y-8">
      <h3>User Profile Card</h3>
      <div>
        {users.map((userData, index) => (
          <UserProfileCard key={index} {...userData}></UserProfileCard>
        ))}
      </div>
    </div>
  );
}

export default ComplexProps;
