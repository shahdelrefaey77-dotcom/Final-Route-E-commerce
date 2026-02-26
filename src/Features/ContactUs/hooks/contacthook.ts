import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactSchema, ContactFormValues } from "../schemas/contact.schema";

const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<ContactFormValues>({
  resolver: zodResolver(ContactSchema),
});