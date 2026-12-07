interface Member {
  name: string;
  avatarUrl?: string;
}

export default function AvatarGroup({ members }: { members: Member[] }) {
  return (
    <div className="flex -space-x-2">
      {members.map((member, index) => {
        const initials = member.name
          .split(' ')
          .map((n) => n[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();

        return (
          <div
            key={index}
            title={member.name}
            className="w-8 h-8 rounded-full border-2 border-white bg-[#F7B98D] text-[#3E2723] text-xs font-bold flex items-center justify-center overflow-hidden"
          >
            {member.avatarUrl ? (
              <img
                src={member.avatarUrl}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            ) : (
              initials
            )}
          </div>
        );
      })}
    </div>
  );
}