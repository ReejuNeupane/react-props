function Card({ children, title, color = "blue" }) {
  const colorClasses = {
    green: "border-green-500 bg-green-50",
    blue: "border-blue-500 bg-blue-50",
    purple: "border-purple-500 bg-purple-50",
    red: "border-red-500 bg-red-50",
  };
  return (
    <div
      className={`border-l-4 ${colorClasses[color]} p-6 rounded-lg shadow-md`}
    >
      {title && (
        <h3 className="text-xl font-bold mb-3 text-gray-600">{title}</h3>
      )}
      <div className="text-gray-700">{children}</div>
    </div>
  );
}

function Container({ children, layout = "vertical" }) {
  const layoutClasses = {
    vertical: "flex flex-col space-y-4",
    horizontal: "flex flex-row flex-wrap gap-4",
    grid: "grid grid-cols-1 md:grid-cols-2 gap-4",
  };
  return <div className={layoutClasses[layout]}>{children}</div>;
}

function ChildrenProps() {
  return (
    <section className="p-8 bg-white rounded-xl shadow-lg">
      <h2 className="text-blue-600 uppercase text-xl font-bold pb-3">
        Children props
      </h2>
      <p className="text-sm text-gray-600">
        The children prop is a built-in, reserved property in React that
        automatically captures whatever content you place between a component's
        opening and closing JSX tags
      </p>
      <div className="space-y-6 pt-3">
        <h3>Card Components with Children: </h3>
        <Container layout="grid">
          <Card title="User Profile" color="green">
            <p className="mb-2">
              <strong>Name:</strong> Reeju Neupane
            </p>
            <p className="mb-2">
              <strong>Email:</strong> reeju@gmail.com
            </p>
            <p className="mb-2">
              <strong>Role:</strong> Developer
            </p>
          </Card>
          <Card title="Statistics" color="blue">
            <p className="flex justify-between mb-2">
              <span>Total Users:</span>
              <span>1,234</span>
            </p>

            <p className="flex justify-between mb-2">
              <span>Active Sessions:</span>
              <span>567</span>
            </p>

            <p className="flex justify-between">
              <span>Revenue:</span>
              <span>$103,800</span>
            </p>
          </Card>
          <Card title="Quick Actions" color="purple">
            <p className="mb-2">
              <strong>Name:</strong> Reeju Neupane
            </p>
            <p className="mb-2">
              <strong>Email:</strong> reeju@gmail.com
            </p>
            <p className="mb-2">
              <strong>Role:</strong> Developer
            </p>
          </Card>
          <Card title="Warning" color="red">
            <p className="mb-2">
              <strong>Name:</strong> Reeju Neupane
            </p>
            <p className="mb-2">
              <strong>Email:</strong> reeju@gmail.com
            </p>
            <p className="mb-2">
              <strong>Role:</strong> Developer
            </p>
          </Card>
        </Container>
      </div>
    </section>
  );
}

export default ChildrenProps;
