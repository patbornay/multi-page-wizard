// formReadOnlyContext.ts
import { createContext, useContext } from "react";

const FormReadOnlyContext = createContext<boolean>(false);
const useFormReadOnly = () => useContext(FormReadOnlyContext);

export { FormReadOnlyContext, useFormReadOnly };
