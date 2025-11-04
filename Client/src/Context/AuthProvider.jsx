import { AuthContext } from './RootContext.jsx'

const AuthProvider = ({ children }) => {
      const count = 0
      return <AuthContext.Provider
              value={{ count }}>{children}</AuthContext.Provider>
}
export default AuthProvider

