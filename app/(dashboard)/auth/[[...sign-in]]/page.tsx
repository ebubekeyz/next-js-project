const page = async ({ params }: { params: { "sign-in": string[] } }) => {
  console.log(params["sign-in"][1]);
  return (
    <div>
      <h1 className="text-4xl">Sign in</h1>
    </div>
  );
};

export default page;
