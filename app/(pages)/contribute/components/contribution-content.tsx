"use client";

import { Breadcrumbs } from "@/app/components/breadcrumbs";
import { SchemaOrg } from "@/app/components/schema-org";
import { useLanguage } from "@/app/context/language-context";
import { ROUTES } from "@/constants/urls";
import {
  BookOpenIcon,
  HeartIcon,
  UsersIcon,
  FilePlusIcon,
  PencilIcon,
  MessageCircleIcon,
  MusicIcon,
} from "lucide-react";
import Link from "next/link";
import { ContributionForm } from "./contribution-form";
import { ContributionGuidelines } from "./contribution-guidelines";
import { ContributionSteps } from "./contribution-steps";

export function ContributionContent() {
  const { t } = useLanguage();

  return (
    <div className="mx-auto grid w-full max-w-[1080px] gap-4 p-4">
      <Breadcrumbs items={[{ label: t("contribute.title") }]} />

      <div className="grid gap-4">
        <div className="grid gap-4">
          <div className="grid gap-2">
            <h1 className="text-2xl font-bold text-gray-700">
              {t("contribute.h1")}
            </h1>
            <p className="text-md text-gray-600">{t("contribute.intro")}</p>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50 p-6 lg:p-8">
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <HeartIcon size={32} className="text-blue-600" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  {t("contribute.features.love.title")}
                </h3>
                <p className="text-sm text-gray-600">
                  {t("contribute.features.love.text")}
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                  <UsersIcon size={32} className="text-green-600" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  {t("contribute.features.community.title")}
                </h3>
                <p className="text-sm text-gray-600">
                  {t("contribute.features.community.text")}
                </p>
              </div>

              <div className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                  <BookOpenIcon size={32} className="text-purple-600" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-700">
                  {t("contribute.features.culture.title")}
                </h3>
                <p className="text-sm text-gray-600">
                  {t("contribute.features.culture.text")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="grid gap-4">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="mb-4 text-xl font-semibold text-gray-700">
                {t("contribute.methods.title")}
              </h2>

              <div className="grid gap-4">
                <div className="rounded-xl bg-blue-50 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <FilePlusIcon size={20} className="text-blue-600" />
                    <h3 className="font-semibold text-gray-700">
                      {t("contribute.methods.new_words.title")}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    {t("contribute.methods.new_words.text")}
                  </p>
                </div>

                <div className="rounded-xl bg-green-50 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <PencilIcon size={20} className="text-green-600" />
                    <h3 className="font-semibold text-gray-700">
                      {t("contribute.methods.corrections.title")}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    {t("contribute.methods.corrections.text")}
                  </p>
                </div>

                <div className="rounded-xl bg-purple-50 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <MessageCircleIcon size={20} className="text-purple-600" />
                    <h3 className="font-semibold text-gray-700">
                      {t("contribute.methods.examples.title")}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    {t("contribute.methods.examples.text")}
                  </p>
                </div>

                <div className="rounded-xl bg-orange-50 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <MusicIcon size={20} className="text-orange-600" />
                    <h3 className="font-semibold text-gray-700">
                      {t("contribute.methods.audio.title")}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600">
                    {t("contribute.methods.audio.text")}
                  </p>
                </div>
              </div>
            </div>

            <ContributionSteps />

            <ContributionGuidelines />
          </div>

          <div className="grid gap-4">
            <div className="rounded-xl border border-green-200 bg-green-50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-green-900">
                {t("contribute.sidebar.quick.title")}
              </h3>
              <p className="mb-4 text-sm text-green-800">
                {t("contribute.sidebar.quick.text")}
              </p>
              <ContributionForm />
            </div>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-blue-900">
                {t("contribute.sidebar.impact.title")}
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    {t("contribute.sidebar.impact.items.received")}
                  </span>
                  <span className="font-semibold text-blue-900">+100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    {t("contribute.sidebar.impact.items.added")}
                  </span>
                  <span className="font-semibold text-blue-900">+300</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    {t("contribute.sidebar.impact.items.corrections")}
                  </span>
                  <span className="font-semibold text-blue-900">+100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    {t("contribute.sidebar.impact.items.active")}
                  </span>
                  <span className="font-semibold text-blue-900">+50</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-purple-200 bg-purple-50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-purple-900">
                {t("contribute.sidebar.recognition.title")}
              </h3>
              <p className="mb-4 text-sm text-purple-800">
                {t("contribute.sidebar.recognition.text")}
              </p>
              <ul className="space-y-2 text-sm text-purple-800">
                <li>• {t("contribute.sidebar.recognition.items.0")}</li>
                <li>• {t("contribute.sidebar.recognition.items.1")}</li>
                <li>• {t("contribute.sidebar.recognition.items.2")}</li>
                <li>• {t("contribute.sidebar.recognition.items.3")}</li>
              </ul>
            </div>

            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6">
              <h3 className="mb-4 text-lg font-semibold text-gray-700">
                {t("contribute.sidebar.help.title")}
              </h3>
              <p className="mb-4 text-sm text-gray-600">
                {t("contribute.sidebar.help.text")}
              </p>
              <Link
                href={ROUTES.contact}
                className="inline-flex items-center rounded-xl bg-gray-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-700"
              >
                {t("contribute.sidebar.help.button")}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <SchemaOrg
        type="website"
        title={t("contribute.meta_title")}
        description={t("contribute.meta_description")}
        url={"https://dicionarioangolano.com/contribute"}
      />
    </div>
  );
}
