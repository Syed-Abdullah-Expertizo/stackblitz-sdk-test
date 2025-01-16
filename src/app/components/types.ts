export type FileContent = {
    file: {
      contents: string
    }
  }
  
  export type DirectoryContent = {
    directory: {
      [key: string]: FileSystemItem
    }
  }
  
  export type FileSystemItem = FileContent | DirectoryContent | { [key: string]: FileSystemItem }
  
  