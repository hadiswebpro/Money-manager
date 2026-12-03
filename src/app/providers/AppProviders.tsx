import type{ReactNode}from"react";import{DataProvider}from"../../contexts/DataContext/DataProvider";import{ThemeProvider}from"../../contexts/ThemeContext/ThemeProvider";
export function AppProviders({children}:{children:ReactNode}){return <ThemeProvider><DataProvider>{children}</DataProvider></ThemeProvider>;}
