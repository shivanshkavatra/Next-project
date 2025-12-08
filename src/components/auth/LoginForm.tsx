"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Link,
  CircularProgress,
  Alert,
  FormControlLabel,
  Switch,
} from "@mui/material";
import { useAuthStore } from "@/lib/store/auth-store";
import { loginUser } from "@/lib/api/auth";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const setAuth = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await loginUser(data);
      setAuth(response.token, response.user);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box
      sx={{
        width: 360,
        height: 464.6,
        mx: "auto",
        mt: "calc(50vh - 232.3px)", // to center vertically
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        gap: "60px",
        position: "relative",
        px: 3,
      }}
    >
      <Box
        sx={{
          width: 360,
          // height: 148, // optional: 74 (height of each text block) * 2
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Roboto",
            fontWeight: 500,
            fontSize: "24px",
            lineHeight: "140%",
          }}
        >
          Hello!! MSIL User
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontSize: "16px",
            color: "#747581",
          }}
        >
          Enter your credentials to access the account
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <br />

        {/* Email & Password Box */}
        <Box
          sx={{ mt: "60px", display: "flex", flexDirection: "column", gap: 3 }}
        >
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter email"
              className={`w-full px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              {...register("email")}
              disabled={isLoading}
              required
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password <span className="text-red-500">*</span>
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              className={`w-full px-4 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
              {...register("password")}
              disabled={isLoading}
              required
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>
        </Box>

        <br />

        <Box display="flex" justifyContent="space-between" alignItems="center">
          <FormControlLabel
            control={<Switch color="primary" disabled={isLoading} />}
            label="Remember me"
          />
          <Link href="/forgot-password" underline="hover">
            Forgot password?
          </Link>
        </Box>

        <br />

        <Button
          fullWidth
          variant="contained"
          type="submit"
          disabled={isLoading}
          onClick={handleSubmit(onSubmit)}
        >
          {isLoading ? <CircularProgress size={24} color="inherit" /> : "Login"}
        </Button>
      </Box>
    </Box>
  );
}
