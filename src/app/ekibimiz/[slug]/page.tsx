import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { founders } from "@/data/site";
import { PhotoPanel } from "@/components/photo-panel";
import { PageHero } from "@/components/page-hero";
export function generateStaticParams(){return founders.map(person=>({slug:person.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;return {title:founders.find(x=>x.slug===slug)?.name??"Ekip Profili"}}
export default async function TeamDetail({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const person=founders.find(x=>x.slug===slug);if(!person)notFound();return <><PageHero compact eyebrow="EKİBİMİZ" title={person.name} copy="Mesleki bilgiler doğrulandıkça bu profil güncellenecektir."/><section className="section"><div className="wrap editorial-grid"><div className="editorial-copy"><p className="eyebrow"><span/>PROFİL BİLGİLERİ</p><h2>Özenli ve açık iletişim.</h2><div className="profile-fields"><p>Eğitim <span>Bilgi eklenecek</span></p><p>Mesleki Geçmiş <span>Bilgi eklenecek</span></p><p>Çalışma Alanları <span>Bilgi eklenecek</span></p></div></div><PhotoPanel className="meeting" label="Büromuzdan bir görünüm"/></div></section></>}
