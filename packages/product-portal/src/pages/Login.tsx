import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button, Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, Input, Label } from '@shared'
import { Map, Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const signIn = async () => {
    await new Promise(resolve => setTimeout(resolve, 800))
    localStorage.setItem('productPortalAuth', 'true')
    window.dispatchEvent(new Event('storage'))
    navigate('/dashboard')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await signIn()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center p-6">
      <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md"
        >
          <div className="w-full max-w-4xl rounded-[24px] bg-white/60 dark:bg-foreground/5 ring-1 ring-border/40 backdrop-blur-xl shadow-xl p-6 sm:p-10">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 text-primary mb-2">
                <Map className="h-8 w-8" />
                <span className="text-2xl font-bold">Zetu</span>
              </div>
              <p className="text-muted-foreground">Transportation made simple</p>
            </div>

            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold text-foreground">Welcome Back</h1>
              <p className="text-sm text-muted-foreground mt-1">Enter your username and password to log in to your account</p>
            </div>

            <Card className="mx-auto max-w-md border-border/60 shadow-md">
              <CardHeader className="space-y-1 pb-4">
                <CardTitle className="text-lg font-semibold">Sign In</CardTitle>
                <CardDescription>Use your Zetu account credentials</CardDescription>
              </CardHeader>
              <form onSubmit={handleSubmit}>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-xs font-medium">Username</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input id="username" name="email" type="text" placeholder="your.username" className="pl-10 h-10 focus:ring-2 focus:ring-primary/20" value={formData.email} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-xs font-medium">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input id="password" name="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" className="pl-10 pr-10 h-10 focus:ring-2 focus:ring-primary/20" value={formData.password} onChange={handleChange} />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-2">
                  <Button type="submit" size="lg" className="w-full h-11 group font-medium hover:shadow-lg hover:shadow-primary/25">
                    Login
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-6">
            By signing in, you agree to our <a href="#" className="text-primary hover:text-primary/80">Terms of Service</a> and <a href="#" className="text-primary hover:text-primary/80">Privacy Policy</a>
          </p>
      </motion.div>
    </div>
  )
}

export default Login