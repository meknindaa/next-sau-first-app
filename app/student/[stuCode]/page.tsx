export default function Page({params}:{params:{stuCode:string}}) {
  
  const {stuCode} = params

  return (
    <div>
      <h1 className="text-center text-2xl font-bold my-4">
        STUDENT CODE : {stuCode}
      </h1>
      <hr/>
      <p className="txt-center mx-10 mt-4">
        ยินดีต้อนรับนักศึกษา
      </p>
    </div>
  );
}