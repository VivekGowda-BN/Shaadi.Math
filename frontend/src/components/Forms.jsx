import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Slider } from "./ui/slider";
import { Switch } from "./ui/switch";
import { motion } from "framer-motion";
import {
  EDUCATION_MULT,
  PROFESSION_BASE,
  CITY_MULT,
  FAMILY_STATUS,
} from "../lib/calculator";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
};
const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.32, ease: "easeOut" } },
};

function Field({ label, children, hint }) {
  return (
    <motion.div variants={item} className="flex flex-col gap-2">
      <Label className="text-[10px] uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400 font-semibold">
        {label}
      </Label>
      {children}
      {hint && <span className="text-xs text-zinc-500 dark:text-zinc-400">{hint}</span>}
    </motion.div>
  );
}

const inputCls =
  "rounded-none border-2 border-zinc-900 dark:border-zinc-100 focus:ring-0 focus:border-zinc-900 dark:focus:border-zinc-100 focus:outline-none bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 h-11 tnum";
const selectTriggerCls =
  "rounded-none border-2 border-zinc-900 dark:border-zinc-100 h-11 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:ring-0";

export function DowryForm({ inputs, setInputs, mode }) {
  const set = (k) => (v) => setInputs((p) => ({ ...p, [k]: v }));

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 gap-6"
    >
      <Field label="Age">
        <Input
          data-testid="dowry-age"
          type="number"
          className={inputCls}
          value={inputs.age}
          onChange={(e) => set("age")(e.target.value)}
        />
      </Field>

      <Field label="Education">
        <Select value={inputs.education} onValueChange={set("education")}>
          <SelectTrigger className={selectTriggerCls} data-testid="dowry-education">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-none border-2 border-zinc-900">
            {Object.keys(EDUCATION_MULT).map((k) => (
              <SelectItem key={k} value={k} className="rounded-none">
                {k}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Profession">
        <Select value={inputs.profession} onValueChange={set("profession")}>
          <SelectTrigger className={selectTriggerCls} data-testid="dowry-profession">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-none border-2 border-zinc-900 max-h-72">
            {Object.keys(PROFESSION_BASE).map((k) => (
              <SelectItem key={k} value={k} className="rounded-none">
                {k}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="City Tier">
        <Select value={inputs.city} onValueChange={set("city")}>
          <SelectTrigger className={selectTriggerCls} data-testid="dowry-city">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-none border-2 border-zinc-900">
            {Object.keys(CITY_MULT).map((k) => (
              <SelectItem key={k} value={k} className="rounded-none">
                {k}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <Field label="Monthly Income (₹)">
        <Input
          data-testid="dowry-income"
          type="number"
          className={inputCls}
          value={inputs.monthlyIncome}
          onChange={(e) => set("monthlyIncome")(e.target.value)}
        />
      </Field>

      {mode === "detailed" && (
        <>
          <Field label="Family Status">
            <Select value={inputs.familyStatus} onValueChange={set("familyStatus")}>
              <SelectTrigger className={selectTriggerCls} data-testid="dowry-family">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none border-2 border-zinc-900">
                {Object.keys(FAMILY_STATUS).map((k) => (
                  <SelectItem key={k} value={k} className="rounded-none">
                    {k}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field label={`Height: ${inputs.height} cm`}>
            <Slider
              data-testid="dowry-height"
              min={140}
              max={210}
              step={1}
              value={[Number(inputs.height)]}
              onValueChange={(v) => set("height")(v[0])}
              className="py-2"
            />
          </Field>

          <Field label={`Looks Rating: ${inputs.looks} / 10`}>
            <Slider
              data-testid="dowry-looks"
              min={1}
              max={10}
              step={1}
              value={[Number(inputs.looks)]}
              onValueChange={(v) => set("looks")(v[0])}
              className="py-2"
            />
          </Field>

          <div className="grid grid-cols-2 gap-6 sm:col-span-2">
            <div className="flex items-center justify-between border-2 border-zinc-900 dark:border-zinc-100 p-3">
              <Label className="text-xs uppercase tracking-[0.18em] font-semibold">
                Owns House
              </Label>
              <Switch
                data-testid="dowry-house"
                checked={inputs.hasHouse}
                onCheckedChange={set("hasHouse")}
              />
            </div>
            <div className="flex items-center justify-between border-2 border-zinc-900 dark:border-zinc-100 p-3">
              <Label className="text-xs uppercase tracking-[0.18em] font-semibold">
                Owns Car
              </Label>
              <Switch
                data-testid="dowry-car"
                checked={inputs.hasCar}
                onCheckedChange={set("hasCar")}
              />
            </div>
          </div>

          <Field label="Hobbies (comma separated)">
            <Input
              data-testid="dowry-hobbies"
              className={inputCls}
              value={inputs.hobbies}
              onChange={(e) => set("hobbies")(e.target.value)}
              placeholder="cricket, guitar, travel"
            />
          </Field>
        </>
      )}
    </motion.div>
  );
}

export function AlimonyForm({ inputs, setInputs, mode }) {
  const set = (k) => (v) => setInputs((p) => ({ ...p, [k]: v }));

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 gap-6"
    >
      <Field label="Your Age">
        <Input
          data-testid="alimony-age"
          type="number"
          className={inputCls}
          value={inputs.age}
          onChange={(e) => set("age")(e.target.value)}
        />
      </Field>
      <Field label="Years of Marriage">
        <Input
          data-testid="alimony-years"
          type="number"
          className={inputCls}
          value={inputs.marriageYears}
          onChange={(e) => set("marriageYears")(e.target.value)}
        />
      </Field>
      <Field label="Spouse Monthly Income (₹)">
        <Input
          data-testid="alimony-spouse-income"
          type="number"
          className={inputCls}
          value={inputs.spouseMonthlyIncome}
          onChange={(e) => set("spouseMonthlyIncome")(e.target.value)}
        />
      </Field>
      <Field label="Your Monthly Income (₹)">
        <Input
          data-testid="alimony-your-income"
          type="number"
          className={inputCls}
          value={inputs.yourMonthlyIncome}
          onChange={(e) => set("yourMonthlyIncome")(e.target.value)}
        />
      </Field>
      <Field label="Number of Kids">
        <Input
          data-testid="alimony-kids"
          type="number"
          className={inputCls}
          value={inputs.kids}
          onChange={(e) => set("kids")(e.target.value)}
        />
      </Field>
      <Field label="City Tier">
        <Select value={inputs.city} onValueChange={set("city")}>
          <SelectTrigger className={selectTriggerCls} data-testid="alimony-city">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-none border-2 border-zinc-900">
            {Object.keys(CITY_MULT).map((k) => (
              <SelectItem key={k} value={k} className="rounded-none">
                {k}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      {mode === "detailed" && (
        <>
          <Field label="Lifestyle During Marriage">
            <Select value={inputs.lifestyle} onValueChange={set("lifestyle")}>
              <SelectTrigger className={selectTriggerCls} data-testid="alimony-lifestyle">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none border-2 border-zinc-900">
                {["Frugal", "Comfortable", "Luxurious", "Ultra-Luxurious"].map((k) => (
                  <SelectItem key={k} value={k} className="rounded-none">
                    {k}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label={`Fault Level: ${inputs.faultLevel} (1=spouse • 5=you)`}>
            <Slider
              data-testid="alimony-fault"
              min={1}
              max={5}
              step={1}
              value={[Number(inputs.faultLevel)]}
              onValueChange={(v) => set("faultLevel")(v[0])}
              className="py-2"
            />
          </Field>
          <Field label="Your Education">
            <Select value={inputs.education} onValueChange={set("education")}>
              <SelectTrigger className={selectTriggerCls} data-testid="alimony-education">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-none border-2 border-zinc-900">
                {Object.keys(EDUCATION_MULT).map((k) => (
                  <SelectItem key={k} value={k} className="rounded-none">
                    {k}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </>
      )}
    </motion.div>
  );
}
