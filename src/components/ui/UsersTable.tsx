"use client";

import { useUsers } from "@/hooks/useUsers";
import { useUsersStore } from "@/store/store";
import { IUser } from "@/units/interfaces";
import React, { useEffect, useMemo, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import toast from "react-hot-toast";
import LanguageSwitcher from "./LanguageSwitcher";

export default function UsersTable({ dict }: { dict: any }) {
  const { users, setUsers } = useUsersStore();

  const { data, isLoading, error } = useUsers();

  const [query, setQuery] = useState<string>("");

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  const filteredUsers = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    return normalizedQuery
      ? users.filter((p) => p.name.toLowerCase().includes(normalizedQuery))
      : users;
  }, [users, query]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  useEffect(() => {
    if (error) {
      const message = (error as Error).message || "Something went wrong";
      toast.error(message);
    }
  }, [error, toast]);

  useEffect(() => {
    if (data) setUsers(data);
  }, [data, setUsers]);

  const currentData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(start, start + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  return (
    <>
      <div className="font-sans flex flex-col gap-4 pb-10">
        <div className="bg-neutral-200 border-none md:px-8 px-4 py-4 text-2xl flex justify-between items-center font-semibold">
          <div>
            {dict.title}{" "}
            <span className="border border-neutral-300 px-2">
              {filteredUsers.length}
            </span>
          </div>

          <LanguageSwitcher />
        </div>
        <div>
          {isLoading ? (
            <div className="h-[85vh] w-full flex justify-center items-center">
              <Spinner className="size-8" />
            </div>
          ) : (
            <div className="md:px-8 px-4 flex flex-col gap-4">
              <input
                type="text"
                placeholder={dict.search_placeholder}
                value={query}
                onChange={(e) => {
                  setCurrentPage(1);
                  setQuery(e.target.value);
                }}
                className="border border-gray-300 rounded-md px-3 py-2 text-base w-60"
              />

              <div className="overflow-x-auto rounded-[5px] border border-neutral-300">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-neutral-200 text-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase">
                        {dict.name}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase">
                        {dict.username}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase">
                        {dict.email}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase">
                        {dict.phone}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase">
                        {dict.company}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase">
                        {dict.website}
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium uppercase">
                        {dict.city}
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-200 bg-white">
                    {currentData?.map((person: IUser, index: number) => (
                      <tr key={index} className="hover:bg-gray-50 transition">
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {person.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {person.username}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {person.email}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {person.phone}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {person.company.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          <a
                            href={`https://${person.website}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline hover:text-blue-800"
                          >
                            {person.website}
                          </a>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {person.address.city}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => goToPage(currentPage - 1)}
                  className="px-3 py-1 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40"
                  disabled={currentPage === 1}
                >
                  {dict.pagination_previous}
                </button>

                {[...Array(totalPages)].map((_, index) => {
                  const page = index + 1;
                  return (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`px-3 py-1 rounded-lg border ${
                        currentPage === page
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                      }`}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  onClick={() => goToPage(currentPage + 1)}
                  className="px-3 py-1 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 disabled:opacity-40"
                  disabled={currentPage === totalPages}
                >
                  {dict.pagination_next}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
