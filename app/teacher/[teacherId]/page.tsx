export default function Page({params}:{params:{teacherId:string}}) {

  const {teacherId} = params

  return (
    <div>
      <h1 className="text-center text-2xl font-bold my-4">
        TEACHER ID : {teacherId}
      </h1>
      <hr/>
      <p className="txt-center mx-10 mt-4">
        สวัสดีคุณครู
      </p>
    </div>
  );
}