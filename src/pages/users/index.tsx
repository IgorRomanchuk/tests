import { useEffect, useState } from "react";
import axios from "axios";
import {Link} from "react-router";

const UsersPage = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const resp = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );
        setUsers(resp.data);
      } catch (error) {
        console.error("Ошибка при загрузке:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  return (
    <>
      <h1 data-testid="users-page">Users page</h1>

      <div data-testid='users-list'>
        {users.map((user: any) => (
          <Link to={`/users/${user.id}`} key={user.id} data-testid="user-item">
            {user.name}
          </Link>
        ))}
      </div>
    </>
  );
};

export default UsersPage;
