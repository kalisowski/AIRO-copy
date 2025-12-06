import { useUser } from '@/features/authentication/hooks/useUser';
import { extractUsername } from '@/shared/utils/extractUsername';

function UserData() {
  const { user } = useUser();

  return (
    <section className="mb-10 flex items-center gap-5">
      {user?.photoURL ? (
        <img className="h-15 w-15 rounded-full bg-white" src={user.photoURL} alt="user profile" />
      ) : (
        <div className="h-15 w-15 rounded-full bg-white" />
      )}
      <div>
        <p className="text-xl text-white">{user?.displayName ?? 'temporary name'}</p>
        <p className="text-grey">{user?.email && extractUsername(user.email)}</p>
      </div>
    </section>
  );
}

export default UserData;
