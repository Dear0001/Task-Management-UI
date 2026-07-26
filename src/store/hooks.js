"use client";

import { useDispatch, useSelector, useStore } from "react-redux";

/**
 * Thin re-exports so components import hooks from one place.
 * (Project is JS, so these are plain aliases — swap for typed
 * versions if you migrate to TypeScript.)
 */
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
export const useAppStore = useStore;
