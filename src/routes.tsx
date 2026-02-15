import {BrowserRouter, Routes, Route, Outlet} from "react-router";
import { EmployeeWrapper } from "./features/employee/wrapper/page";

const RoutesWrapper = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<EmployeeWrapper />}>
          <Route path="employee" element={<div>employee page  <Outlet/></div>}>
            <Route path="history" element={<div>history</div>}></Route>
            <Route path="skills" element={<div>skills</div>}></Route>
            <Route path="additional-details" element={<div>additional details</div>}></Route>
            <Route path="review" element={<div>review</div>}></Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export {RoutesWrapper};