



export interface UserProps {
  userName: string;
  email: string;
  profilePicUrl?: string;
  id?: string;
  googleId?: string;
}



export class User {

  public userName: string;
  public email: string;
  public profilePicUrl?: string;
  public id?: string;
  public googleId?: string;

  constructor(props: UserProps) {

    this.userName = props.userName;
    this.email = props.email;
    this.profilePicUrl = props.profilePicUrl;
    this.id = props.id;
    this.googleId = props.googleId;
    
  }

}
